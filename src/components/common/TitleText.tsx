import CustomText from './CustomText';

interface TitleTextProps {
  text: string;
  textClassName?: string;
  className?: string;
}

const TitleText: React.FC<TitleTextProps> = ({
  text,
  textClassName = 'text-neutral-50 text-[12px]',
  className = '',
}) => {
  return (
    <CustomText
      className={`${textClassName} ${className} font-bold leading-tight tracking-[2.4px] uppercase`}>
      {text}
    </CustomText>
  );
};

export default TitleText;
