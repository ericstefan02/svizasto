import CustomText from './CustomText';

interface TitleTextProps {
  text: string;
  textClassName?: string;
  className?: string;
}

const TitleText: React.FC<TitleTextProps> = ({
  text,
  textClassName = 'text-suplementary-700 text-base font-semibold',
  className = '',
}) => {
  return (
    <CustomText
      className={`${textClassName} ${className} leading-tight tracking-wider`}>
      {text}
    </CustomText>
  );
};

export default TitleText;
